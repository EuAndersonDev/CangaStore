import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import { BagProvider } from './bag/BagProvider'
import './styles/global.css'
import './styles/ui.css'

// O data router habilita ScrollRestoration e as transições entre páginas.
const router = createBrowserRouter([{ path: '*', element: <App /> }])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BagProvider>
      <RouterProvider router={router} />
    </BagProvider>
  </StrictMode>,
)
