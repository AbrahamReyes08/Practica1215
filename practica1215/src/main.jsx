import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ListaEstudiantes from './pages/listaEstudiantes.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ListaEstudiantes />
  </StrictMode>,
)
