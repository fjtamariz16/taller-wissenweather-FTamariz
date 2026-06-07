import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useClima } from '../hooks/useClima'
import NavBar        from '../organisms/NavBar'
import ClimaActual   from '../organisms/ClimaActual'
import PronosticoGrid from '../organisms/PronosticoGrid'
import Spinner       from '../atoms/Spinner'
import ErrorMsg      from '../atoms/ErrorMsg'

export default function PaginaInicio() {
  const [ciudad, setCiudad] = useState('quito')
  const { datos, cargando, error } = useClima(ciudad)

  return (
    <>
      <Helmet>
        <title>
          {datos ? `${datos.actual.temp}°C en ${datos.ciudad} — WissenWeather` : 'WissenWeather'}
        </title>
        <meta name="description"
              content={datos
                ? `Clima actual en ${datos.ciudad}: ${datos.actual.temp}°C, ${datos.actual.clima.desc}.`
                : 'Consulta el clima en tiempo real para ciudades de Ecuador.'} />
      </Helmet>

      {/* SKIP LINK — accesibilidad */}
      <a href="#contenido-principal"
         className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2
                    focus:z-50 bg-sky-500 text-white px-4 py-2 rounded-lg text-sm">
        Saltar al contenido
      </a>

      <NavBar ciudadActual={ciudad} onCiudadChange={setCiudad} />

      <main id="contenido-principal"
            className="max-w-5xl mx-auto px-4 py-8 min-h-screen">

        {/* Hero */}
        <section className="text-center mb-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-3">
            {datos ? <>
              <span className="text-teal-400">{datos.ciudad}</span>
            </> : 'WissenWeather'}
          </h1>
          <p className="text-slate-300 text-lg">
            Clima en tiempo real para Ecuador
          </p>
        </section>

        {/* Estados */}
        {cargando && (
          <div className="flex flex-col items-center gap-4 py-20">
            <Spinner size="lg" />
            <p className="text-slate-300">Cargando clima...</p>
          </div>
        )}

        {error && <ErrorMsg mensaje={`Error al cargar el clima: ${error}`} />}

        {/* Contenido */}
        {datos && !cargando && (
          <div className="flex flex-col gap-6">
            <ClimaActual datos={datos.actual} ciudad={datos.ciudad} />
            <PronosticoGrid pronostico={datos.pronostico} />
          </div>
        )}
      </main>

      <footer className="border-t border-slate-800 py-6 mt-8">
        <p className="text-center text-slate-500 text-sm">
          Datos proporcionados por{' '}
          <a href="https://open-meteo.com" target="_blank" rel="noopener noreferrer"
             className="text-teal-400 hover:text-teal-300 transition-colors">
            Open-Meteo
          </a>{' '}
          — API gratuita y de código abierto.
        </p>
      </footer>
    </>
  )
}