import { useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight, Pencil, Plus, Trash2 } from 'lucide-react'
import { lessons } from '../content/lessons'
import { EmptyState, PageHeading, Pill } from '../components/ui'
import type { Objective, Progress } from '../lib/model'
import { objectiveSchema, periods } from '../lib/model'
import { go } from '../lib/navigation'
import { formatDate } from '../lib/study'
import type { SaveProgress } from './Library'

function offsetMonth(month: string, delta: number) {
  const date = new Date(month + '-01T12:00:00Z')
  date.setUTCMonth(date.getUTCMonth() + delta)
  return date.toISOString().slice(0, 7)
}

export function Agenda({ data, save, selectedMonth }: { data: Progress; save: SaveProgress; selectedMonth?: string }) {
  const [startMonth] = useState(() => data.objectives.filter(goal => !goal.done).sort((a, b) => a.date.localeCompare(b.date))[0]?.date.slice(0, 7) || '2027-01')
  const month = selectedMonth || startMonth
  const [filter, setFilter] = useState('Todos')
  const [editor, setEditor] = useState<Objective>()
  const [removing, setRemoving] = useState<string>()
  const [validation, setValidation] = useState('')
  const [busy, setBusy] = useState(false)
  const objectives = data.objectives
    .filter(item => item.date.startsWith(month) && (filter === 'Todos' || item.period === filter))
    .sort((a, b) => a.date.localeCompare(b.date))
  const monthTitle = formatDate(month + '-01', { month: 'long', year: 'numeric' })

  function create() {
    setValidation('')
    setRemoving(undefined)
    setEditor({ id: crypto.randomUUID(), title: '', date: month + '-01', period: 'Semanal', done: false })
  }

  async function saveObjective(item: Objective) {
    const result = objectiveSchema.safeParse(item)
    if (!result.success) {
      setValidation('Escribe un objetivo (hasta 100 caracteres) y una fecha válida.')
      return
    }
    setBusy(true)
    const ok = await save(current => ({
      ...current,
      objectives: current.objectives.some(existing => existing.id === item.id)
        ? current.objectives.map(existing => existing.id === item.id ? { ...result.data, done: existing.done } : existing)
        : [...current.objectives, result.data],
    }))
    setBusy(false)
    if (ok) {
      setEditor(undefined)
      go('/agenda/' + item.date.slice(0, 7))
    }
  }

  return <>
    <PageHeading icon={CalendarDays} title="Agenda académica" description="Organiza objetivos diarios, semanales y mensuales para tu primer año.">
      <button className="button primary" onClick={create}><Plus size={18} /> Nuevo objetivo</button>
    </PageHeading>
    {editor && <form className="surface agenda-editor" onSubmit={event => { event.preventDefault(); void saveObjective(editor) }}>
      <h2>{data.objectives.some(item => item.id === editor.id) ? 'Editar objetivo' : 'Nuevo objetivo'}</h2>
      <p>Usa objetivos académicos sin información de pacientes.</p>
      {validation && <p role="alert" className="error-text">{validation}</p>}
      <div className="form-grid">
        <label className="form-field wide">Objetivo<input autoFocus required maxLength={100} value={editor.title} onChange={event => setEditor({ ...editor, title: event.target.value })} /></label>
        <label className="form-field">Fecha<input type="date" required value={editor.date} onChange={event => setEditor({ ...editor, date: event.target.value })} /></label>
        <label className="form-field">Frecuencia<select value={editor.period} onChange={event => setEditor({ ...editor, period: event.target.value as Objective['period'] })}>{periods.map(period => <option key={period}>{period}</option>)}</select></label>
        <label className="form-field wide">Tema de la biblioteca<select value={editor.lesson ?? ''} onChange={event => setEditor({ ...editor, lesson: event.target.value || undefined })}><option value="">Sin tema vinculado</option>{lessons.map(lesson => <option key={lesson.id} value={lesson.id}>{lesson.title}</option>)}</select></label>
      </div>
      <div className="detail-actions"><button type="submit" disabled={busy} className="button primary">Guardar objetivo</button><button type="button" disabled={busy} className="button secondary" onClick={() => setEditor(undefined)}>Cancelar</button></div>
    </form>}
    <div className="filter-bar agenda-headers">
      <div className="month-picker">
        {month !== '0000-01' && <a className="icon-button" aria-label="Mes anterior" href={'#/agenda/' + offsetMonth(month, -1)}><ChevronLeft size={20} /></a>}
        <h2>{monthTitle}</h2>
        {month !== '9999-12' && <a className="icon-button" aria-label="Mes siguiente" href={'#/agenda/' + offsetMonth(month, 1)}><ChevronRight size={20} /></a>}
      </div>
      <div className="filters" aria-label="Frecuencia del objetivo">{['Todos', ...periods].map(item => <button className="filter" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div>
    </div>
    {objectives.length === 0 ? <EmptyState title="Sin objetivos para este mes" description="Añade un objetivo, cambia el filtro o navega a otro mes." /> :
      <div className="surface rows goal-list">{objectives.map(goal => <article className="goal-row" key={goal.id}>
        <span className="date-tile"><strong>{formatDate(goal.date, { day: '2-digit' })}</strong><small>{formatDate(goal.date, { month: 'short' }).replace('.', '')}</small></span>
        <div className="row-label"><strong>{goal.title}</strong><small>{goal.period}{goal.lesson && lessons.some(lesson => lesson.id === goal.lesson) && <a className="text-link" href={'#/biblioteca/' + goal.lesson}> · Abrir tema</a>}</small></div>
        {goal.done && <Pill>Completado</Pill>}
        <label className="goal-check"><input type="checkbox" aria-label={'Completar ' + goal.title} checked={goal.done} disabled={busy} onChange={() => void save(current => ({ ...current, objectives: current.objectives.map(item => item.id === goal.id ? { ...item, done: !item.done } : item) }))} /></label>
        <button type="button" className="icon-button" aria-label={'Editar ' + goal.title} onClick={() => { setValidation(''); setRemoving(undefined); setEditor(goal); window.scrollTo(0, 0) }}><Pencil size={17} /></button>
        <button type="button" className="icon-button" aria-label={'Eliminar ' + goal.title} onClick={() => setRemoving(goal.id)}><Trash2 size={17} /></button>
        {removing === goal.id && <div className="remove-goal"><span>¿Eliminar este objetivo?</span><button className="button danger" type="button" disabled={busy} onClick={async () => {
          setBusy(true)
          if (await save(current => ({ ...current, objectives: current.objectives.filter(item => item.id !== goal.id) }))) setRemoving(undefined)
          setBusy(false)
        }}>Eliminar</button><button className="button secondary" type="button" onClick={() => setRemoving(undefined)}>Cancelar</button></div>}
      </article>)}</div>}
  </>
}
