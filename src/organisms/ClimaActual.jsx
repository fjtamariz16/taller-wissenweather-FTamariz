import StatItem from '../molecules/StatItem'

export default function ClimaActual({ datos, ciudad }) {
  const { temp, tempSens, viento, humedad, clima } = datos

  // Color de temperatura
  const colorTemp = temp >= 28 ? 'text-red-400'
    : temp >= 20 ? 'text-orange-400'
    : temp >= 12 ? 'text-yellow-400'
    : 'text-sky-400'

  return (
    <section aria-labelledby="clima-titulo"
             className="bg-slate-800/60 dark:bg-slate-900/60
                        backdrop-blur-sm border border-slate-700/50
                        rounded-2xl p-6 md:p-8">

      {/* Ciudad y condición */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 id="clima-titulo"
              className="text-slate-400 text-sm font-medium mb-1">
            Clima actual en
          </h2>
          <p className="text-white text-2xl font-bold">{ciudad}</p>
        </div>
        <div className="text-right">
          <span className="text-4xl" role="img" aria-label={clima.desc}>
            {clima.icon}
          </span>
          <p className="text-slate-400 text-sm mt-1">{clima.desc}</p>
        </div>
      </div>

      {/* Temperatura principal */}
      <div className="mb-6">
        <p className={`text-7xl font-bold leading-none ${colorTemp}`}>
          {temp}<span className="text-3xl text-slate-400">°C</span>
        </p>
        <p className="text-slate-400 text-sm mt-2">
          Sensación térmica: {tempSens}°C
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <StatItem icon="💧" label="Humedad"  value={humedad} unit="%" />
        <StatItem icon="💨" label="Viento"   value={viento}  unit=" km/h" />
        <StatItem icon="🌡" label="Sensación" value={tempSens} unit="°C" />
      </div>
    </section>
  )
}