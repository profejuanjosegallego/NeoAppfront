import React from 'react'

function Landing({ setSeccion }) {
  return (
    <>
      <section className="landing">
        <span className="landing-badge">Plataforma de Finanzas Personales</span>
        <h1>
          Controla tus <span>gastos</span> de forma inteligente
        </h1>
        <p>
          NeoApp te permite gestionar usuarios, categorizar gastos, registrar comercios
          y medios de pago en una sola plataforma moderna y eficiente.
        </p>
        <div className="landing-buttons">
          <button className="btn-primary" onClick={() => setSeccion('servicios')}>
            Explorar Servicios
          </button>
          <button className="btn-secondary">
            Documentación API
          </button>
        </div>
      </section>

      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">👤</div>
          <h3>Gestión de Usuarios</h3>
          <p>Crea, modifica y administra usuarios con validaciones de documentos y datos personales.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">💰</div>
          <h3>Control de Gastos</h3>
          <p>Registra y categoriza todos tus gastos asociados a cada usuario del sistema.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🏪</div>
          <h3>Comercios</h3>
          <p>Administra los comercios donde realizas tus compras con NIT y datos de contacto.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">💳</div>
          <h3>Medios de Pago</h3>
          <p>Gestiona tarjetas y medios de pago con franquicia y estado activo/inactivo.</p>
        </div>
      </div>

      <div className="stats-section">
        <div className="stat-card">
          <div className="stat-number">REST</div>
          <div className="stat-label">API Architecture</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">CRUD</div>
          <div className="stat-label">Operaciones Completas</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">H2</div>
          <div className="stat-label">Base de Datos</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">JPA</div>
          <div className="stat-label">Persistencia</div>
        </div>
      </div>
    </>
  )
}

export default Landing
