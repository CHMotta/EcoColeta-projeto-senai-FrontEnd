import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './styles/variables.css'
import './styles/themes/dark.css'
import './styles/themes/light.css'
import './styles/themes/color-scheme-cyan.css'
import './styles/themes/color-scheme-purple.css'
import './styles/breakpoints.css'
import './styles/global.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
