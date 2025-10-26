import React from 'react'
import { Link } from 'react-router-dom'

export default function App() {
  return (
    <div className="page center">
      <div style={{maxWidth:640}}>
        <h1>ATS - Dashboard</h1>
        <p>Bienvenido al panel.</p>
        <div style={{display:'flex',gap:12}}>
          <Link to="/candidates/new">
            <button className="btn primary" aria-label="Añadir candidato">Añadir Candidato</button>
          </Link>
          <Link to="/candidates">
            <button className="btn ghost">Ver Candidatos</button>
          </Link>
        </div>
      </div>
    </div>
  )
}
