import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

type Candidate = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  createdAt: string
  cvFileName?: string
}

export default function CandidatesList(){
  const [items, setItems] = useState<Candidate[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    axios.get('http://localhost:3010/api/candidates', { timeout: 8000 })
      .then(r => { if(!cancelled) setItems(r.data) })
      .catch(e => { if(!cancelled) setError(e?.response?.data || e.message) })
      .finally(() => { if(!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [])

  return (
    <div className="page">
      <div className="topbar">
        <div className="brand">ATS</div>
        <div className="nav-links">
          <Link to="/"><button className="btn ghost">Dashboard</button></Link>
          <Link to="/candidates/new"><button className="btn primary">Añadir</button></Link>
        </div>
      </div>
      <h2>Lista de Candidatos</h2>
      {error && <div className="alert error">{String(error)}</div>}
      {loading && <div>Buscando candidatos…</div>}
      {!loading && items && (
        <div style={{overflowX:'auto'}}>
          <table style={{width:'100%',borderCollapse:'collapse'}}>
            <thead style={{textAlign:'left',borderBottom:'1px solid rgba(255,255,255,0.04)'}}>
              <tr>
                <th style={{padding:8}}>Nombre</th>
                <th style={{padding:8}}>Email</th>
                <th style={{padding:8}}>Tel</th>
                <th style={{padding:8}}>Fecha</th>
                <th style={{padding:8}}>CV</th>
              </tr>
            </thead>
            <tbody>
              {items.map(it => (
                <tr key={it.id} style={{borderBottom:'1px solid rgba(255,255,255,0.02)'}}>
                  <td style={{padding:8}}>{it.firstName} {it.lastName}</td>
                  <td style={{padding:8}}>{it.email}</td>
                  <td style={{padding:8}}>{it.phone}</td>
                  <td style={{padding:8}}>{new Date(it.createdAt).toLocaleString()}</td>
                  <td style={{padding:8}}>{it.cvFileName ? <a className="btn ghost" href={`http://localhost:3010/api/candidates/${it.id}/cv`}>Descargar</a> : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {!loading && items && items.length === 0 && <div className="help">No hay candidatos aún.</div>}
    </div>
  )
}
