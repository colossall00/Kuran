import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AylarTablosu from './aylar_tablosu_v2.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AylarTablosu />
  </StrictMode>,
)