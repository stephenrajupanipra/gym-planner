import { useState } from 'react'

export default function ExImg({ images, name, className = '' }) {
  const [bad, setBad] = useState(false)
  if (!images.length || bad)
    return <div role="img" aria-label={name} className={'flex items-center justify-center bg-mist text-2xl ' + className}>🏋</div>
  return (
    <div className={'relative overflow-hidden bg-mist ' + className}>
      <img src={images[0]} alt={name} loading="lazy" onError={() => setBad(true)} className="absolute inset-0 h-full w-full object-cover" />
      {images[1] && <img src={images[1]} alt="" loading="lazy" onError={() => setBad(true)} className="xfade absolute inset-0 h-full w-full object-cover" />}
    </div>
  )
}
