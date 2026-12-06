import { useRef, useState } from 'react'
import { ArrowRight, ChartNoAxesColumnIncreasing, Download, History, Upload } from 'lucide-react'
import { cases } from '../content/cases'
import { lessons } from '../content/lessons'
import { EmptyState, IconBox, PageHeading, Pill } from '../components/ui'
import { formatDate, localDate, reviewDate } from '../lib/study'
import { readBackup } from '../lib/model'
import type { Progress } from '../lib/model'
import type { SaveProgress } from './Library'

function downloadProgress(data: Progress) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'vascular-r1-progreso.json'
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function ProgressPage({ data, save }: { data: Progress; save: SaveProgress }) {
  const fileInput = useRef<HTMLInputElement>(null)
  const [backup, setBackup] = useState<Progress>()
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const attempts = [...data.attempts].sort((a, b) => b.completedAt.localeCompare(a.completedAt))
  const dateFormat = new Intl.DateTimeFormat('es-SV', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/El_Salvador' })
  const completed = lessons.filter(lesson => data.completed.includes(lesson.id))
  const today = localDate(new Date())
  const reviews = cases.flatMap(item => {
    const date = reviewDate(attempts, item.id)
    return date ? [{ item, date }] : []
  }).sort((a, b) => a.date.localeCompare(b.date))
  const skills = lessons.filter(lesson => lesson.priority)
  async function choose(file?: File) {
    setBackup(undefined)
    setNotice('')
    setError('')
    if (!file) return
    try {
      if (file.size > 5_000_000) throw new Error('Tamaño máximo excedido.')
      setBackup(readBackup(await file.text()))
    } catch {
      setError('No se pudo leer el archivo. Elige una copia de VASCULAR R1 válida y de hasta 5 MB.')
    }
  }

  return <>
    <PageHeading icon={ChartNoAxesColumnIncreasing} title="Mi progreso" description="Consulta competencias, intentos y temas que conviene repasar." />
    <div className="progress-grid">
      <section className="surface lesson-detail"><h2>Ruta inicial hacia R2</h2><p>{completed.length} de {lessons.length} temas estudiados. El avance registra tu estudio personal.</p>
        <progress aria-label="Progreso de lectura" value={completed.length} max={lessons.length} />
        <div className="progress-topics">{skills.map(lesson => {
          const practice = attempts.filter(attempt => cases.some(item => item.lesson === lesson.id && item.id === attempt.caseId))
          return <a key={lesson.id} href={'#/biblioteca/' + lesson.id}><span><strong>{lesson.title}</strong><small>{data.completed.includes(lesson.id) ? 'Tema estudiado' : 'Lectura pendiente'} · {practice.length ? practice.length + ' intentos' : 'Práctica pendiente'}</small></span><ArrowRight size={17} /></a>
        })}</div>
      </section>
      <section className="surface lesson-detail"><h2>Copias de seguridad</h2><p>El progreso se guarda en este navegador. Exporta una copia para llevarlo a otro dispositivo.</p>
        <input ref={fileInput} hidden type="file" accept=".json,application/json" onChange={event => { void choose(event.target.files?.[0]); event.target.value = '' }} />
        <div className="detail-actions"><button className="button secondary" onClick={() => downloadProgress(data)}><Download size={17} /> Exportar progreso</button><button className="button secondary" disabled={busy} onClick={() => fileInput.current?.click()}><Upload size={17} /> Importar progreso</button></div>
        {error && <p role="alert" className="error-text">{error}</p>}
        {notice && <p role="status" className="success">{notice}</p>}
        {backup && <div className="finding"><p>Esta copia contiene {backup.completed.length} {backup.completed.length === 1 ? 'tema estudiado' : 'temas estudiados'}, {backup.attempts.length} intentos y {backup.objectives.length} objetivos. Importarla reemplaza el progreso de este navegador.</p><div className="detail-actions">
          <button className="button primary" disabled={busy} onClick={async () => {
            setBusy(true)
            if (await save(() => backup)) {
              setBackup(undefined)
              setNotice('Copia restaurada.')
            }
            setBusy(false)
          }}>Restaurar copia</button><button className="button secondary" disabled={busy} onClick={() => setBackup(undefined)}>Cancelar</button>
        </div></div>}
      </section>
    </div>
    <section className="surface lesson-detail" aria-labelledby="review-title">
      <h2 id="review-title">Repaso espaciado</h2>
      <p>El próximo repaso se calcula con los intentos del caso. Los errores acortan el intervalo a un día y los aciertos consecutivos lo amplían.</p>
      {reviews.length ? <div className="progress-topics">{reviews.map(({ item, date }) => <a key={item.id} href={'#/evaluacion/' + item.id}>
        <span><strong>{item.title}</strong><small>{date <= today ? 'Listo para repasar' : formatDate(date, { dateStyle: 'medium' })}</small></span><ArrowRight size={17} />
      </a>)}</div> : <a className="text-link" href="#/evaluacion">Iniciar una evaluación <ArrowRight size={16} /></a>}
    </section>
    <section className="dashboard-section" aria-labelledby="history-title">
      <div className="section-heading"><h2 id="history-title">Historial de intentos</h2><a href="#/simulador" className="text-link">Abrir simulador <ArrowRight size={17} /></a></div>
      {!attempts.length ? <EmptyState title="Todavía no hay intentos" description="Al finalizar un caso, tu puntuación y tus errores aparecerán aquí." /> : <div className="surface rows">{attempts.map(attempt => {
        const item = cases.find(clinicalCase => clinicalCase.id === attempt.caseId)
        return <details className="history-row" key={attempt.id}>
          <summary><IconBox icon={History} accent="purple" /><span className="row-label"><strong>{item?.title ?? 'Caso de otra edición'}</strong><small>{dateFormat.format(new Date(attempt.completedAt))} · {attempt.mode === 'simulacion' ? 'Simulación' : 'Evaluación'}</small></span><Pill accent={attempt.errors.length ? 'amber' : 'teal'}>{attempt.score}/{attempt.answers.length}</Pill></summary>
          <div className="history-details">{attempt.errors.length ? <><h3>Errores para repasar</h3><ul>{attempt.errors.map(index => <li key={index}>{item?.questions[index]?.prompt ?? 'Pregunta ' + (index + 1)}</li>)}</ul></> : <p>Todas las respuestas fueron correctas.</p>}
            {item && <a href={'#/biblioteca/' + item.lesson} className="text-link">Repasar tema <ArrowRight size={16} /></a>}
          </div>
        </details>
      })}</div>}
    </section>
  </>
}
