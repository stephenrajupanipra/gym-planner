export function Field({ label, className = '', ...p }) {
  return (
    <label className={'flex min-w-0 flex-1 flex-col gap-2 text-sm font-bold ' + className}>
      {label}
      <input {...p} className="h-12 w-full border border-mist bg-white px-2 text-base font-normal" />
    </label>
  )
}
