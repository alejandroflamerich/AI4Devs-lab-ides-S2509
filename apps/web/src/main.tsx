import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import App from './App'
import CandidatesNew from './routes/CandidatesNew'
import CandidatesList from './routes/CandidatesList'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/candidates/new" element={<CandidatesNew />} />
        <Route path="/candidates" element={<CandidatesList />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
