import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import BattleShipMain from './components/battleship/BattleShipMain.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
