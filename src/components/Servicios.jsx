import React, { useState, useEffect } from 'react'

// ============================================================
// CONFIGURACIÓN DEL SERVICIO
// Inserta aquí la URL base de tu API REST:
// Ejemplo: "http://localhost:8080/api/v1/usuarios"
// ============================================================
const API_URL = ""
// ============================================================

const ENDPOINTS_INFO = [
  { metodo: 'GET', ruta: '/api/v1/usuarios', descripcion: 'Listar todos los usuarios' },
  { metodo: 'GET', ruta: '/api/v1/usuarios/{id}', descripcion: 'Buscar usuario por ID' },
  { metodo: 'POST', ruta: '/api/v1/usuarios', descripcion: 'Guardar un nuevo usuario' },
  { metodo: 'PUT', ruta: '/api/v1/usuarios/{id}', descripcion: 'Modificar un usuario' },
  { metodo: 'DELETE', ruta: '/api/v1/usuarios/{id}', descripcion: 'Eliminar un usuario' },
]

const CODIGO_EJEMPLOS = {
  guardar: `const guardarUsuario = async () => {
  const response = await fetch("TU_URL_AQUI", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nombres: "Juan Pérez",
      tipoDocumento: "Cedula",
      documento: "1234567890",
      edad: 25
    })
  });
  const data = await response.json();
  console.log(data);
}`,
  listar: `const listarUsuarios = async () => {
  const response = await fetch("TU_URL_AQUI");
  const data = await response.json();
  console.log(data);
}`,
  buscar: `const buscarUsuario = async (id) => {
  const response = await fetch(\`TU_URL_AQUI/\${id}\`);
  const data = await response.json();
  console.log(data);
}`,
  modificar: `const modificarUsuario = async (id) => {
  const response = await fetch(\`TU_URL_AQUI/\${id}\`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nombres: "Nombre Actualizado",
      tipoDocumento: "Cedula",
      documento: "1234567890",
      edad: 30
    })
  });
  const data = await response.json();
  console.log(data);
}`,
  eliminar: `const eliminarUsuario = async (id) => {
  const response = await fetch(\`TU_URL_AQUI/\${id}\`, {
    method: "DELETE"
  });
  const data = await response.json();
  console.log(data);
}`
}

function Servicios() {
  const [form, setForm] = useState({
    nombres: '',
    tipoDocumento: 'Cedula',
    documento: '',
    edad: ''
  })
  const [idBuscar, setIdBuscar] = useState('')
  const [resultado, setResultado] = useState(null)
  const [loading, setLoading] = useState(false)
  const [mensaje, setMensaje] = useState(null)
  const [codigoActivo, setCodigoActivo] = useState('listar')

  const servicioConfigurado = API_URL && API_URL.trim() !== ''

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const limpiarMensaje = () => {
    setTimeout(() => setMensaje(null), 5000)
  }

  const guardarUsuario = async () => {
    setCodigoActivo('guardar')
    setLoading(true)
    setMensaje(null)
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombres: form.nombres,
          tipoDocumento: form.tipoDocumento,
          documento: form.documento,
          edad: parseInt(form.edad)
        })
      })
      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Error al guardar usuario')
      }
      const data = await response.json()
      setResultado(data)
      setMensaje({ tipo: 'exito', texto: 'Usuario guardado exitosamente' })
      setForm({ nombres: '', tipoDocumento: 'Cedula', documento: '', edad: '' })
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message })
    } finally {
      setLoading(false)
      limpiarMensaje()
    }
  }

  const listarUsuarios = async () => {
    setCodigoActivo('listar')
    setLoading(true)
    setMensaje(null)
    try {
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('Error al listar usuarios')
      const data = await response.json()
      setResultado(data)
      setMensaje({ tipo: 'exito', texto: `Se encontraron ${data.length} usuario(s)` })
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message })
    } finally {
      setLoading(false)
      limpiarMensaje()
    }
  }

  const buscarUsuario = async () => {
    setCodigoActivo('buscar')
    if (!idBuscar) {
      setMensaje({ tipo: 'error', texto: 'Ingresa un ID para buscar' })
      limpiarMensaje()
      return
    }
    setLoading(true)
    setMensaje(null)
    try {
      const response = await fetch(`${API_URL}/${idBuscar}`)
      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Usuario no encontrado')
      }
      const data = await response.json()
      setResultado(data)
      setMensaje({ tipo: 'exito', texto: 'Usuario encontrado' })
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message })
    } finally {
      setLoading(false)
      limpiarMensaje()
    }
  }

  const modificarUsuario = async () => {
    setCodigoActivo('modificar')
    if (!idBuscar) {
      setMensaje({ tipo: 'error', texto: 'Ingresa el ID del usuario a modificar' })
      limpiarMensaje()
      return
    }
    setLoading(true)
    setMensaje(null)
    try {
      const response = await fetch(`${API_URL}/${idBuscar}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombres: form.nombres,
          tipoDocumento: form.tipoDocumento,
          documento: form.documento,
          edad: parseInt(form.edad)
        })
      })
      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Error al modificar usuario')
      }
      const data = await response.json()
      setResultado(data)
      setMensaje({ tipo: 'exito', texto: 'Usuario modificado exitosamente' })
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message })
    } finally {
      setLoading(false)
      limpiarMensaje()
    }
  }

  const eliminarUsuario = async () => {
    setCodigoActivo('eliminar')
    if (!idBuscar) {
      setMensaje({ tipo: 'error', texto: 'Ingresa el ID del usuario a eliminar' })
      limpiarMensaje()
      return
    }
    setLoading(true)
    setMensaje(null)
    try {
      const response = await fetch(`${API_URL}/${idBuscar}`, {
        method: 'DELETE'
      })
      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Error al eliminar usuario')
      }
      setResultado(null)
      setMensaje({ tipo: 'exito', texto: 'Usuario eliminado exitosamente' })
      setIdBuscar('')
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message })
    } finally {
      setLoading(false)
      limpiarMensaje()
    }
  }

  const renderResultado = () => {
    if (loading) {
      return (
        <div className="loading">
          <div className="spinner"></div>
          <span>Consultando API...</span>
        </div>
      )
    }

    if (!resultado) {
      return <p className="placeholder-text">Los resultados de las consultas aparecerán aquí...</p>
    }

    if (Array.isArray(resultado)) {
      if (resultado.length === 0) {
        return <p className="placeholder-text">No se encontraron usuarios</p>
      }
      return (
        <table className="tabla-usuarios">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombres</th>
              <th>Tipo Doc.</th>
              <th>Documento</th>
              <th>Edad</th>
            </tr>
          </thead>
          <tbody>
            {resultado.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.nombres}</td>
                <td>{u.tipoDocumento}</td>
                <td>{u.documento}</td>
                <td>{u.edad}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )
    }

    return (
      <table className="tabla-usuarios">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombres</th>
            <th>Tipo Doc.</th>
            <th>Documento</th>
            <th>Edad</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{resultado.id}</td>
            <td>{resultado.nombres}</td>
            <td>{resultado.tipoDocumento}</td>
            <td>{resultado.documento}</td>
            <td>{resultado.edad}</td>
          </tr>
        </tbody>
      </table>
    )
  }

  const getMetodoColor = (metodo) => {
    switch (metodo) {
      case 'GET': return '#4ade80'
      case 'POST': return '#fbbf24'
      case 'PUT': return '#60a5fa'
      case 'DELETE': return '#f87171'
      default: return '#94a3b8'
    }
  }

  // Si no está configurado el servicio, mostrar pantalla de pendiente
  if (!servicioConfigurado) {
    return (
      <section className="servicios">
        <h2>Consumo de <span>API REST</span></h2>

        <div className="pendiente-section">
          <div className="pendiente-icono">&#9881;</div>
          <h3>Pendiente de configurar servicios</h3>
          <p>
            Para habilitar el consumo de la API, abre el archivo
            <code> src/components/Servicios.jsx </code>
            y configura la constante <code>API_URL</code> con la URL de tu backend.
          </p>
          <div className="pendiente-codigo">
            <span className="pendiente-archivo">src/components/Servicios.jsx</span>
            <pre>{`// ============================================================
// CONFIGURACIÓN DEL SERVICIO
// Inserta aquí la URL base de tu API REST:
// Ejemplo: "http://localhost:8080/api/v1/usuarios"
// ============================================================
const API_URL = ""
// ============================================================`}</pre>
          </div>
        </div>

        {/* Referencia de Endpoints disponibles */}
        <div className="form-section">
          <h3>Endpoints Disponibles (Referencia)</h3>
          <div className="endpoints-lista">
            {ENDPOINTS_INFO.map((ep, i) => (
              <div key={i} className="endpoint-item">
                <span className="endpoint-metodo" style={{ color: getMetodoColor(ep.metodo) }}>
                  {ep.metodo}
                </span>
                <code className="endpoint-ruta">{ep.ruta}</code>
                <span className="endpoint-desc">{ep.descripcion}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Código de referencia */}
        <div className="form-section">
          <h3>Código JavaScript (async/await + fetch)</h3>
          <div className="codigo-tabs">
            {Object.keys(CODIGO_EJEMPLOS).map((key) => (
              <button
                key={key}
                className={`codigo-tab ${codigoActivo === key ? 'active' : ''}`}
                onClick={() => setCodigoActivo(key)}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>
          <pre className="codigo-bloque">
            <code>{CODIGO_EJEMPLOS[codigoActivo]}</code>
          </pre>
        </div>
      </section>
    )
  }

  // Si está configurado, mostrar interfaz completa funcional
  return (
    <section className="servicios">
      <h2>Consumo de <span>API REST</span></h2>
      <p className="servicios-descripcion">
        Conectado a: <code className="url-conectada">{API_URL}</code>
      </p>

      {/* Referencia de Endpoints */}
      <div className="form-section">
        <h3>Endpoints Disponibles</h3>
        <div className="endpoints-lista">
          {ENDPOINTS_INFO.map((ep, i) => (
            <div key={i} className="endpoint-item">
              <span className="endpoint-metodo" style={{ color: getMetodoColor(ep.metodo) }}>
                {ep.metodo}
              </span>
              <code className="endpoint-ruta">{ep.ruta}</code>
              <span className="endpoint-desc">{ep.descripcion}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Código */}
      <div className="form-section">
        <h3>Código JavaScript (async/await + fetch)</h3>
        <div className="codigo-tabs">
          {Object.keys(CODIGO_EJEMPLOS).map((key) => (
            <button
              key={key}
              className={`codigo-tab ${codigoActivo === key ? 'active' : ''}`}
              onClick={() => setCodigoActivo(key)}
            >
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>
        <pre className="codigo-bloque">
          <code>{CODIGO_EJEMPLOS[codigoActivo]}</code>
        </pre>
      </div>

      {mensaje && (
        <div className={mensaje.tipo === 'exito' ? 'mensaje-exito' : 'mensaje-error'}>
          {mensaje.texto}
        </div>
      )}

      {/* Formulario de prueba */}
      <div className="form-section">
        <h3>Probar en Vivo</h3>
        <div className="form-grid">
          <div className="form-group">
            <label>Nombres Completos</label>
            <input
              type="text"
              name="nombres"
              value={form.nombres}
              onChange={handleChange}
              placeholder="Ej: Juan Pérez"
            />
          </div>
          <div className="form-group">
            <label>Tipo Documento</label>
            <select name="tipoDocumento" value={form.tipoDocumento} onChange={handleChange}>
              <option value="Cedula">Cédula</option>
              <option value="Tarjeta_identidad">Tarjeta de Identidad</option>
              <option value="Pasaporte">Pasaporte</option>
              <option value="Registro_civil">Registro Civil</option>
            </select>
          </div>
          <div className="form-group">
            <label>Documento</label>
            <input
              type="text"
              name="documento"
              value={form.documento}
              onChange={handleChange}
              placeholder="Ej: 1234567890"
            />
          </div>
          <div className="form-group">
            <label>Edad</label>
            <input
              type="number"
              name="edad"
              value={form.edad}
              onChange={handleChange}
              placeholder="Ej: 25"
            />
          </div>
        </div>

        <div className="form-grid" style={{ marginBottom: '1.5rem' }}>
          <div className="form-group">
            <label>ID (para buscar/modificar/eliminar)</label>
            <input
              type="number"
              value={idBuscar}
              onChange={(e) => setIdBuscar(e.target.value)}
              placeholder="Ej: 1"
            />
          </div>
        </div>

        <div className="form-actions">
          <button className="btn-action btn-guardar" onClick={guardarUsuario} disabled={loading}>
            POST - Guardar
          </button>
          <button className="btn-action btn-listar" onClick={listarUsuarios} disabled={loading}>
            GET - Listar Todos
          </button>
          <button className="btn-action btn-buscar" onClick={buscarUsuario} disabled={loading}>
            GET - Buscar por ID
          </button>
          <button className="btn-action btn-modificar" onClick={modificarUsuario} disabled={loading}>
            PUT - Modificar
          </button>
          <button className="btn-action btn-eliminar" onClick={eliminarUsuario} disabled={loading}>
            DELETE - Eliminar
          </button>
        </div>
      </div>

      <div className="resultado-section">
        <h3>Respuesta del Servidor</h3>
        <div className="resultado-content">
          {renderResultado()}
        </div>
      </div>
    </section>
  )
}

export default Servicios
