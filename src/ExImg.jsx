import { useState } from 'react'

export default function ExImg({ images, name, className = '' }) {
  const [bad, setBad] = useState(false)
  const base = 'bg-stone-200 dark:bg-stone-800 ' + className
  if (!images.length || bad)
    return (
      <div role="img" aria-label={name} className={'flex items-center justify-center text-2xl ' + base}>
        🏋
      </div>
    )
  return (
    <div className={'relative overflow-hidden ' + base}>
      <img src={images[0]} alt={name} loading="lazy" onError={() => setBad(true)}
        className="absolute inset-0 h-full w-full object-cover" />
      {images[1] && (
        <img src={images[1]} alt="" loading="lazy" onError={() => setBad(true)}
          className="xfade absolute inset-0 h-full w-full object-cover" />
      )}
    </div>
  )
}
