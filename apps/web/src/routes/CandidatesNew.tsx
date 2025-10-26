import React, { useState, useRef, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import axios from 'axios'

// Client-side validation schema (basic)
const MAX_FILE_BYTES = 5 * 1024 * 1024 // 5MB
const ALLOWED_MIMES = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']

const schema = z.object({
  firstName: z.string().min(1, 'Nombre requerido'),
  lastName: z.string().min(1, 'Apellido requerido'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(7).max(20),
  address: z.string().min(1),
  education: z.string().min(1),
  workExperience: z.string().min(1),
  cv: z.any().optional(),
})

type CandidateForm = z.infer<typeof schema>

export default function CandidatesNew(){
  const { register, handleSubmit, reset, setValue, watch, formState: { errors, isSubmitting } } = useForm<CandidateForm>({ resolver: zodResolver(schema) })
  const [message, setMessage] = useState<string | null>(null)
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null)
  const [selectedFileSize, setSelectedFileSize] = useState<number | null>(null)
  const [uploadProgress, setUploadProgress] = useState<number>(0)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  // watch the cv field so we can display file name/size when user selects
  const watchedCv = watch('cv') as FileList | undefined

  useEffect(() => {
    const f = watchedCv && watchedCv[0]
    if (f) {
      setSelectedFileName(f.name)
      setSelectedFileSize(f.size)
    } else {
      setSelectedFileName(null)
      setSelectedFileSize(null)
    }
  }, [watchedCv])

  const onSubmit = async (data: any) => {
    setMessage(null)

    // client-side file checks
    const fileList: FileList | undefined = data.cv
    const file = fileList && fileList[0]
    if (!file) {
      setMessage('Por favor adjunta el CV (PDF o DOCX).')
      return
    }
    if (file.size > MAX_FILE_BYTES) {
      setMessage('El CV excede el límite de 5 MB.')
      return
    }
    if (!ALLOWED_MIMES.includes(file.type)) {
      setMessage('Formato de CV no soportado (usa PDF o DOCX).')
      return
    }

    const fd = new window.FormData()
    fd.append('firstName', data.firstName)
    fd.append('lastName', data.lastName)
    fd.append('email', data.email)
    fd.append('phone', data.phone)
    fd.append('address', data.address)
    fd.append('education', data.education)
    fd.append('workExperience', data.workExperience)
    fd.append('cv', file, file.name)

    try{
      setUploadProgress(0)
      const resp = await axios.post('http://localhost:3010/api/candidates', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 15000,
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const pct = Math.round((progressEvent.loaded * 100) / progressEvent.total)
            setUploadProgress(pct)
          }
        }
      })
      setMessage(typeof resp.data === 'string' ? resp.data : resp.data?.message || 'Candidato añadido')
      setUploadProgress(100)
      // small delay to show 100% then reset
      setTimeout(() => setUploadProgress(0), 400)
      reset()
      // clear file input value too
      if (fileInputRef.current) fileInputRef.current.value = ''
      setSelectedFileName(null)
      setSelectedFileSize(null)
      setValue('cv', undefined)
    } catch (err: any) {
      const serverMsg = err?.response?.data || err?.message || 'Error desconocido'
      setMessage(typeof serverMsg === 'string' ? serverMsg : JSON.stringify(serverMsg))
      setUploadProgress(0)
    }
  }

  return (
    <div className="page">
      <div className="topbar">
        <div className="brand">ATS</div>
        <div className="nav-links">
          <Link to="/"><button className="btn ghost">Dashboard</button></Link>
          <Link to="/candidates"><button className="btn ghost">Ver Candidatos</button></Link>
        </div>
      </div>
      <h2>Añadir Candidato</h2>
      {message && <div role="alert" className={message?.toLowerCase().includes('error') ? 'alert error' : 'alert'}>{message}</div>}
  <form onSubmit={handleSubmit(onSubmit)} className="form-grid">
        <div className="field">
          <label>Nombre</label>
          <input className="" {...register('firstName')} aria-describedby="firstNameError" />
          <div id="firstNameError" className="help">{errors.firstName?.message as string}</div>
        </div>
        <div className="field">
          <label>Apellido</label>
          <input {...register('lastName')} aria-describedby="lastNameError" />
          <div id="lastNameError" className="help">{errors.lastName?.message as string}</div>
        </div>

        <div className="field">
          <label>Email</label>
          <input type="email" {...register('email')} aria-describedby="emailError" />
          <div id="emailError" className="help">{errors.email?.message as string}</div>
        </div>
        <div className="field">
          <label>Teléfono</label>
          <input type="tel" {...register('phone')} aria-describedby="phoneError" />
          <div id="phoneError" className="help">{errors.phone && 'Teléfono inválido'}</div>
        </div>

        <div className="field full">
          <label>Dirección</label>
          <input {...register('address')} aria-describedby="addressError" />
          <div id="addressError" className="help">{errors.address?.message as string}</div>
        </div>

        <div className="field">
          <label>Educación</label>
          <input {...register('education')} aria-describedby="educationError" />
          <div id="educationError" className="help">{errors.education?.message as string}</div>
        </div>
        <div className="field">
          <label>Experiencia laboral</label>
          <input {...register('workExperience')} aria-describedby="workExperienceError" />
          <div id="workExperienceError" className="help">{errors.workExperience?.message as string}</div>
        </div>

        <div className="field full">
          <label>CV (PDF/DOCX, ≤5MB)</label>
          <input ref={fileInputRef} className="file-input" type="file" onChange={(e)=>{ const files = e.target.files; setValue('cv', files); if(files && files[0]){ setSelectedFileName(files[0].name); setSelectedFileSize(files[0].size) } else { setSelectedFileName(null); setSelectedFileSize(null) } }} aria-describedby="cvError" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" />
          <div id="cvError" className="help">{errors.cv && 'CV requerido o formato inválido'}</div>
          {selectedFileName && (
            <div style={{marginTop:8,display:'flex',alignItems:'center',gap:12}}>
              <div style={{fontSize:13,color:'var(--muted)'}}>{selectedFileName} {selectedFileSize ? `· ${(selectedFileSize/1024).toFixed(0)}KB` : ''}</div>
              <button type="button" className="btn ghost" onClick={() => { if(fileInputRef.current) fileInputRef.current.value=''; setValue('cv', undefined); setSelectedFileName(null); setSelectedFileSize(null); }}>Quitar</button>
            </div>
          )}
          {uploadProgress > 0 && (
            <div style={{marginTop:8}}>
              <div style={{height:8,background:'rgba(255,255,255,0.04)',borderRadius:8,overflow:'hidden'}}>
                <div style={{height:'100%',width:`${uploadProgress}%`,background:'linear-gradient(90deg,var(--accent),var(--accent-2))',transition:'width .2s'}} />
              </div>
              <div className="help">Subida: {uploadProgress}%</div>
            </div>
          )}
        </div>

        <div className="field full actions">
          <button className="btn primary" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Guardando...' : 'Guardar'}</button>
          <button className="btn ghost" type="button" onClick={() => reset()}>Limpiar</button>
        </div>
      </form>
    </div>
  )
}
