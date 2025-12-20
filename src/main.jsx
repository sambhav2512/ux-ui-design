import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import People from './components/context/People.jsx'

createRoot(document.getElementById('root')).render(
    <People>
      <App/>
    </People>,
)
