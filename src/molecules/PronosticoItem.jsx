export default function PronosticoItem({ fecha, max, min, clima }) {
  const dia = new Date(fecha + 'T12:00:00').toLocaleDateString('es-EC', {
    weekday: 'short', day: 'numeric'
  })
  return (
    <div className="flex flex-col items-center gap-1 p-3
                    bg-slate-700/40 dark:bg-slate-800/40
                    rounded-xl border border-slate-600/30
                    hover:border-sky-500/50 transition-colors">
      <p className="text-slate-400 text-xs font-medium capitalize">{dia}</p>
      <span className="text-2xl" role="img" aria-label={clima.desc}>{clima.icon}</span>
      <p className="text-slate-300 text-xs">{clima.desc}</p>
      <div className="flex gap-2 text-sm font-semibold mt-1">
        <span className="text-orange-400">{max}°</span>
        <span className="text-slate-500">/</span>
        <span className="text-sky-400">{min}°</span>
      </div>
    </div>
  )
}