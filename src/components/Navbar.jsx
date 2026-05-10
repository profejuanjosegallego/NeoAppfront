import React from 'react'

function Navbar({ seccion, setSeccion }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => setSeccion('landing')}>
        NeoApp
      </div>
      <div className="navbar-links">
        <button
          className={seccion === 'landing' ? 'active' : ''}
          onClick={() => setSeccion('landing')}
        >
          Inicio
        </button>
        <button
          className={seccion === 'servicios' ? 'active' : ''}
          onClick={() => setSeccion('servicios')}
        >
          Servicios
        </button>
      </div>
    </nav>
  )
}

export default Navbar
