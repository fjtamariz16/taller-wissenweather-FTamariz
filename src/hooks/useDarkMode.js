import { useState, useEffect } from 'react'

export function useDarkMode() {
  const [oscuro, setOscuro] = useState(() => {
    const guardado = localStorage.getItem('tema-weather')
    if (guardado) return guardado === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', oscuro)
    localStorage.setItem('tema-weather', oscuro ? 'dark' : 'light')
  }, [oscuro])

  return [oscuro, () => setOscuro(o => !o)]
}