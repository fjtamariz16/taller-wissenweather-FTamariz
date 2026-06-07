import PronosticoItem from '../molecules/PronosticoItem'

export default function PronosticoGrid({ pronostico }) {
  return (
    <section aria-labelledby="pronostico-titulo"
             className="bg-cyan-950/30 dark:bg-indigo-950/20
                        border border-teal-700/80 rounded-2xl p-6">
      <h2 id="pronostico-titulo"
          className="text-white font-semibold mb-4 flex items-center gap-2">
        <span aria-hidden="true">📅</span>
        Pronóstico 5 días
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {pronostico.map((dia) => (
          <PronosticoItem key={dia.fecha} {...dia} />
        ))}
      </div>
    </section>
  )
}