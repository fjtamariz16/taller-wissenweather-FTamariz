export default function StatItem({ icon, label, value, unit = '' }) {
  return (
    <div className="flex flex-col items-center gap-1 p-3
                    bg-slate-700/50 dark:bg-slate-800/50 rounded-xl">
      <span className="text-2xl" role="img" aria-label={label}>{icon}</span>
      <p className="text-slate-400 dark:text-slate-500 text-xs font-medium">{label}</p>
      <p className="text-white dark:text-slate-100 font-bold text-lg">
        {value}<span className="text-sm font-normal text-slate-400">{unit}</span>
      </p>
    </div>
  )
}