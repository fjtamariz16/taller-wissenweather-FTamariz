import { useState, useEffect } from 'react'

// Ciudades de Ecuador con sus coordenadas
export const CIUDADES = {
  quito:     { lat: -0.2298,  lon: -78.5249, nombre: 'Quito'     },
  guayaquil: { lat: -2.1710,  lon: -79.9224, nombre: 'Guayaquil' },
  cuenca:    { lat: -2.8974,  lon: -79.0045, nombre: 'Cuenca'    },
  loja:      { lat: -3.9931,  lon: -79.2042, nombre: 'Loja'      },
  manta:     { lat: -0.9677,  lon: -80.7089, nombre: 'Manta'     },
}

// Mapear weathercode de Open-Meteo a emoji + descripción
export function interpretarClima(code) {
  if (code === 0)         return { icon: '☀️',  desc: 'Despejado'      }
  if (code <= 3)          return { icon: '🌤',  desc: 'Parcialmente nublado' }
  if (code <= 48)         return { icon: '☁️',  desc: 'Nublado'        }
  if (code <= 67)         return { icon: '🌧',  desc: 'Lluvia'         }
  if (code <= 77)         return { icon: '❄️',  desc: 'Nieve'          }
  if (code <= 82)         return { icon: '🌦',  desc: 'Aguacero'       }
  return                         { icon: '⛈',  desc: 'Tormenta'       }
}

export function useClima(ciudadKey = 'quito') {
  const [datos,    setDatos]    = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error,    setError]    = useState(null)

  useEffect(() => {
    const ciudad = CIUDADES[ciudadKey]
    if (!ciudad) {
      setError('Ciudad no encontrada')
      setCargando(false)
      return
    }

    let activo = true
    setCargando(true)
    setError(null)

    const params = new URLSearchParams({
      latitude:  ciudad.lat,
      longitude: ciudad.lon,
      current:   'temperature_2m,windspeed_10m,weathercode,relativehumidity_2m,apparent_temperature',
      daily:     'temperature_2m_max,temperature_2m_min,weathercode',
      timezone:  'America/Guayaquil',
      forecast_days: 5,
    })

    fetch(`https://api.open-meteo.com/v1/forecast?${params}`)
      .then(r => { if (!r.ok) throw new Error(`Error ${r.status}`); return r.json() })
      .then(json => {
        if (!activo) return
        setDatos({
          ciudad:    ciudad.nombre,
          actual: {
            temp:      Math.round(json.current.temperature_2m),
            tempSens:  Math.round(json.current.apparent_temperature),
            viento:    Math.round(json.current.windspeed_10m),
            humedad:   json.current.relativehumidity_2m,
            clima:     interpretarClima(json.current.weathercode),
          },
          pronostico: json.daily.time.map((fecha, i) => ({
            fecha,
            max:  Math.round(json.daily.temperature_2m_max[i]),
            min:  Math.round(json.daily.temperature_2m_min[i]),
            clima: interpretarClima(json.daily.weathercode[i]),
          })),
        })
        setCargando(false)
      })
      .catch(e => {
        if (activo) { setError(e.message); setCargando(false) }
      })

    return () => { activo = false }
  }, [ciudadKey])

  return { datos, cargando, error }
}