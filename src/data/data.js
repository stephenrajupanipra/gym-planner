import { useCallback, useEffect, useState } from 'react'
import curated from './curated.json'

export const GROUPS = ['Warm-up', 'Push', 'Pull', 'Legs', 'Cardio', 'Core & Isometric', 'Plyometric', 'Stretching']

const BASE = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/'
export const DATA_URL = BASE + 'dist/exercises.json'
const IMG = BASE + 'exercises/'

// Optional: exercise id -> YouTube video ID, e.g. { plank: 'pSHjTRCQxIw' }
export const YT_OVERRIDES = {}

export const ytUrl = (x) =>
  YT_OVERRIDES[x.id]
    ? 'https://www.youtube.com/watch?v=' + YT_OVERRIDES[x.id]
    : 'https://www.youtube.com/results?search_query=' +
      encodeURIComponent(x.name).replace(/%20/g, '+') + '+proper+form'

function buildItems(ds) {
  const byId = new Map(ds.map((e) => [e.id, e]))
  return curated.map((c) => {
    const e = c.ds && byId.get(c.ds)
    return {
      id: c.id, name: c.name, group: c.group, benefits: c.benefits,
      primary: e ? e.primaryMuscles : c.muscles || [],
      secondary: e ? e.secondaryMuscles : [],
      equipment: e ? e.equipment || 'body only' : c.equipment || 'body only',
      steps: e ? e.instructions : c.steps || [],
      images: e ? e.images.map((p) => IMG + p) : []
    }
  })
}

export function useLibrary() {
  const [s, set] = useState({ status: 'loading', items: [] })
  const load = useCallback(async () => {
    set({ status: 'loading', items: [] })
    try {
      const r = await fetch(DATA_URL)
      if (!r.ok) throw new Error('HTTP ' + r.status)
      set({ status: 'ready', items: buildItems(await r.json()) })
    } catch {
      set({ status: 'error', items: [] })
    }
  }, [])
  useEffect(() => { load() }, [load])
  return { ...s, retry: load }
}
