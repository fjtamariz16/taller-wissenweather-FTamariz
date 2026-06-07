export default function Badge({ children, color = 'sky' }) {
  const colors = {
    sky:     'bg-sky-900/50 text-sky-300 border-sky-700',
    orange:  'bg-orange-900/50 text-orange-300 border-orange-700',
    emerald: 'bg-emerald-900/50 text-emerald-300 border-emerald-700',
  }
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full
                      text-xs font-semibold border ${colors[color]}`}>
      {children}
    </span>
  )
}