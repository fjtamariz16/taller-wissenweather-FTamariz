import { HelmetProvider } from 'react-helmet-async'
import PaginaInicio from './pages/PaginaInicio'

function App() {
  return (
    <HelmetProvider>
      <div className="min-h-screen bg-gradient-to-br
                      from-slate-900 via-slate-800 to-slate-900
                      dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        <PaginaInicio />
      </div>
    </HelmetProvider>
  )
}

export default App