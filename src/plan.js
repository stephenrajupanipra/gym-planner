import { useEffect, useState } from 'react'

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const KEY = 'gym.plan.v1'
let n = 0
const uid = () => Date.now().toString(36) + (n++).toString(36)
const it = (exId, sets, reps, note = '') => ({ uid: uid(), exId, sets, reps, note })
const day = (label, items = [], rest = false) => ({ label, rest, items })

export const defaultPlan = () => ({ days: [
  day('Push', [it('flat-barbell-bench-press', '4', '5-8'), it('overhead-dumbbell-press', '3', '8-10'),
    it('incline-dumbbell-press', '3', '8-12'), it('cable-lateral-raise', '4', '12-20'), it('cable-chest-fly', '3', '12-15'),
    it('overhead-rope-triceps-extension', '3', '10-12'), it('triceps-rope-pushdown', '3', '10-15')]),
  day('Tempo Run', [it('tempo-run', '', '6 km', '1 km warm-up, 4 km tempo, 1 km cool-down')]),
  day('Pull', [it('pull-ups', '4', '6-10'), it('barbell-row', '4', '6-8'), it('seated-cable-row', '3', '10-12'),
    it('wide-grip-lat-pulldown', '3', '10-12'), it('face-pull', '3', '15-20'), it('reverse-pec-deck', '3', '15-20'),
    it('dumbbell-bicep-curl', '3', '8-12')]),
  day('Legs', [it('reverse-incline-treadmill-walk', '', '8-10 min'), it('barbell-back-squat', '4', '5-8'),
    it('romanian-deadlift', '3', '8-10'), it('bulgarian-split-squat', '3', '8-10/leg'), it('single-leg-rdl', '3', '8-10/leg'),
    it('hamstring-curl', '3', '10-15'), it('standing-calf-raise', '4', '10-15')]),
  day('Rest', [], true),
  day('Long Run', [it('long-run', '', '10 km', 'Easy pace')]),
  day('Rest', [], true)
] })

const s = (v) => (typeof v === 'string' ? v : '')
function clean(p) {
  if (!p || !Array.isArray(p.days) || p.days.length !== 7) return null
  return { days: p.days.map((d) => ({
    label: s(d?.label), rest: !!d?.rest,
    items: (Array.isArray(d?.items) ? d.items : []).filter((i) => s(i?.exId))
      .map((i) => ({ uid: uid(), exId: i.exId, sets: s(i.sets), reps: s(i.reps), note: s(i.note) }))
  })) }
}

export function usePlan() {
  const [plan, setPlan] = useState(() => {
    try { const p = clean(JSON.parse(localStorage.getItem(KEY))); if (p) return p } catch {}
    return defaultPlan()
  })
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(plan)) } catch {} }, [plan])
  const upd = (d, f) => setPlan((p) => ({ days: p.days.map((x, i) => (i === d ? f(x) : x)) }))
  return {
    plan,
    total: plan.days.reduce((a, d) => a + (d.rest ? 0 : d.items.length), 0),
    add: (exId, days, sets, reps) => setPlan((p) => ({ days: p.days.map((d, i) =>
      days.includes(i) ? { ...d, rest: false, items: [...d.items, it(exId, sets, reps)] } : d) })),
    edit: (d, id, patch) => upd(d, (x) => ({ ...x, items: x.items.map((i) => (i.uid === id ? { ...i, ...patch } : i)) })),
    remove: (d, id) => upd(d, (x) => ({ ...x, items: x.items.filter((i) => i.uid !== id) })),
    insert: (d, idx, item) => upd(d, (x) => { const a = [...x.items]; a.splice(idx, 0, item); return { ...x, rest: false, items: a } }),
    move: (d, id, dir) => upd(d, (x) => {
      const a = [...x.items], i = a.findIndex((y) => y.uid === id), j = i + dir
      if (j < 0 || j >= a.length) return x
      ;[a[i], a[j]] = [a[j], a[i]]
      return { ...x, items: a }
    }),
    label: (d, v) => upd(d, (x) => ({ ...x, label: v })),
    rest: (d, v) => upd(d, (x) => ({ ...x, rest: v })),
    reset: () => setPlan(defaultPlan()),
    load: (raw) => { const p = clean(raw); if (p) setPlan(p); return !!p }
  }
}
