import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App'


// In this particular page render this <App /> as component module
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
