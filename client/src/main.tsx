import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './Styles/Global.css'
import { RouterProvider } from 'react-router-dom'
import { Router } from './App/Router'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={Router}/>
  </StrictMode>,
)
