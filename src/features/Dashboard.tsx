import { ArrowRight, BookOpen, CalendarDays, ChartNoAxesColumnIncreasing, ChevronRight, ClipboardCheck, Crosshair, FlaskConical, Scissors, Zap } from 'lucide-react'
import { cases } from '../content/cases'
import { lessons } from '../content/lessons'
import type { Progress } from '../lib/model'
import { formatDate, localDate } from '../lib/study'
import { base, categoryIcons, IconBox, Pill, TimeLabel } from '../components/ui'

export function Dashboard({ data }: { data: Progress }) {
  const completed = lessons.filter(lesson => data.completed.includes(lesson.id)).length
  const percentage = Math.round(completed / lessons.length * 100)
  const casesDone = cases.filter(item => data.attempts.some(attempt => attempt.caseId === item.id)).length
  const goalsDone = data.objectives.filter(item => item.done).length
  const agenda = data.objectives.filter(item => !item.done).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3)
  const date = localDate(new Date())
  const shortcut = lessons.find(item => item.priority && !data.completed.includes(item.id))
  const stats = [
    { label: 'Progreso académico', icon: ChartNoAxesColumnIncreasing, accent: 'teal', value: percentage + '%', detail: 'de la biblioteca completada' },
    { label: 'Temas estudiados', icon: BookOpen, accent: 'blue', value: completed + ' / ' + lessons.length, detail: 'temas en la biblioteca' },
    { label: 'Casos resueltos', icon: FlaskConical, accent: 'purple', value: casesDone + ' / ' + cases.length, detail: data.attempts.length + (data.attempts.length === 1 ? ' intento registrado' : ' intentos registrados') },
    { label: 'Objetivos cumplidos', icon: Crosshair, accent: 'amber', value: goalsDone + ' / ' + data.objectives.length, detail: 'en tu agenda académica' },
  ] as const

  return <>
    <section className="hero">
      <img className="hero-art" src={base + 'images/vascular-hero.webp'} alt="" />
      <div className="hero-content">
        <div className="hero-kicker"><span /> CIRUGÍA VASCULAR PERIFÉRICA</div>
        <h1>Tu residencia vascular,<br /><em>paso a paso.</em></h1>
        <p>Estudia, practica y sigue tu progreso de R1 a R2 en el Hospital Nacional Zacamil.</p>
        <div className="hero-actions">
          <a className="button primary" href={shortcut ? '#/biblioteca/' + shortcut.id : '#/biblioteca'}><BookOpen size={18} /> {completed > 0 ? 'Continuar estudio' : 'Comenzar a estudiar'} <ArrowRight size={17} /></a>
          <a className="button hero-secondary" href="#/simulador"><FlaskConical size={17} /> Ir al simulador</a>
        </div>
      </div>
    </section>

    <section className="dashboard-section" aria-labelledby="overview-title">
      <div className="section-heading"><h2 id="overview-title">Resumen académico</h2><time dateTime={date} className="date-label"><CalendarDays size={16} />{formatDate(date, { day: 'numeric', month: 'long', year: 'numeric' })}</time></div>
      <div className="stats-grid">{stats.map(({ label, icon, accent, value, detail }) => (
        <article key={label} className="surface stat">
          <div className="stat-title"><IconBox icon={icon} accent={accent} /><h3>{label}</h3></div>
          <strong className="stat-value">{value}</strong><small>{detail}</small>
        </article>
      ))}</div>
    </section>

    <div className="dashboard-columns dashboard-section">
      <section aria-labelledby="focus-title">
        <div className="section-heading"><h2 id="focus-title">Prioridades R1</h2><a href="#/biblioteca" className="text-link">Ver biblioteca <ChevronRight size={16} /></a></div>
        <div className="surface rows">
          {lessons.filter(item => item.priority).map(lesson => <a key={lesson.id} href={'#/biblioteca/' + lesson.id} className="lesson-row">
            <IconBox icon={categoryIcons[lesson.category]} accent={lesson.accent} />
            <span className="row-label"><strong>{lesson.title}</strong><small>{lesson.summary}</small></span>
            {data.completed.includes(lesson.id) ? <Pill>Completado</Pill> : <TimeLabel minutes={lesson.minutes} />}<ChevronRight size={17} className="row-arrow" />
          </a>)}
        </div>
      </section>
      <section aria-labelledby="upcoming-title">
        <div className="section-heading"><h2 id="upcoming-title">Próximos objetivos</h2><a href="#/agenda" className="text-link">Ver agenda <ChevronRight size={16} /></a></div>
        <div className="surface rows">
          {agenda.length ? agenda.map(goal => <a href={'#/agenda/' + goal.date.slice(0, 7)} key={goal.id} className="agenda-row">
            <span className="date-tile"><strong>{formatDate(goal.date, { day: '2-digit' })}</strong><small>{formatDate(goal.date, { month: 'short' }).replace('.', '')}</small></span>
            <span className="row-label"><strong>{goal.title}</strong><small>Objetivo {goal.period.toLowerCase()}</small></span>
            <ChevronRight size={17} className="row-arrow" />
          </a>) : <p className="inline-empty">No tienes objetivos pendientes.</p>}
        </div>
      </section>
    </div>

    <section className="dashboard-section" aria-labelledby="shortcuts-title">
      <div className="section-heading"><h2 id="shortcuts-title">Accesos rápidos</h2></div>
      <div className="shortcut-grid">
        <a className="surface shortcut" href="#/guardia"><IconBox icon={Zap} accent="red" /><span><strong>Consulta de guardia</strong><small>Hallazgos y decisiones iniciales</small></span><ArrowRight size={18} /></a>
        <a className="surface shortcut" href="#/evaluacion"><IconBox icon={ClipboardCheck} accent="purple" /><span><strong>Evaluación</strong><small>Pon a prueba tu razonamiento</small></span><ArrowRight size={18} /></a>
        <a className="surface shortcut" href="#/biblioteca/preparacion"><IconBox icon={Scissors} accent="teal" /><span><strong>Preparación quirúrgica</strong><small>Revisa anatomía y cuidados</small></span><ArrowRight size={18} /></a>
      </div>
    </section>
  </>
}
