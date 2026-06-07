import { useDarkMode } from '../hooks/useDarkMode'
import { CIUDADES } from '../hooks/useClima'

export default function NavBar({ ciudadActual, onCiudadChange }) {
  const [oscuro, toggleTema] = useDarkMode()

  return (
    <header className="bg-slate-900/80 dark:bg-slate-950/80
                       backdrop-blur-md border-b border-slate-700/50
                       sticky top-0 z-50">
      <nav aria-label="Navegación principal"
           className="max-w-5xl mx-auto px-4 py-3
                      flex items-center justify-between gap-4">

        {/* Logo */}
        <a href="/" className="text-white font-bold text-lg flex items-center gap-2"
           aria-label="WissenWeather - Inicio">
          🌤 <span className="hidden sm:inline">WissenWeather</span>
        </a>

        {/* Selector de ciudad */}
        <select
          value={ciudadActual}
          onChange={(e) => onCiudadChange(e.target.value)}
          aria-label="Seleccionar ciudad"
          className="bg-slate-700 dark:bg-slate-800 border border-slate-600
                     text-slate-200 text-sm rounded-lg px-3 py-1.5
                     focus:outline-none focus:ring-2 focus:ring-sky-500">
          {Object.entries(CIUDADES).map(([key, ciudad]) => (
            <option key={key} value={key}>{ciudad.nombre}</option>
          ))}
        </select>

        {/* Toggle dark mode */}
        <button
          onClick={toggleTema}
          aria-label={oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          className="p-2 rounded-lg bg-slate-700 hover:bg-slate-600
                     dark:bg-slate-800 dark:hover:bg-slate-700
                     text-slate-300 transition-colors">
          {oscuro ? '☀️' : '🌙'}
        </button>
      </nav>
    </header>
  )
}