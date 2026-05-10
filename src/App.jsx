import React, { useState } from 'react'
import Landing from './components/Landing.jsx'
import Servicios from './components/Servicios.jsx'
import Navbar from './components/Navbar.jsx'

function App() {
  const [seccion, setSeccion] = useState('landing')

  return (
    <div className="app">
      <Navbar seccion={seccion} setSeccion={setSeccion} />
      {seccion === 'landing' && <Landing setSeccion={setSeccion} />}
      {seccion === 'servicios' && <Servicios />}
    </div>
  )
}

export default App
