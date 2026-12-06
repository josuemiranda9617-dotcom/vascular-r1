import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardCheck, FlaskConical, Microscope, RotateCcw, Stethoscope, XCircle } from 'lucide-react'
import { cases } from '../content/cases'
import type { ClinicalCase } from '../content/cases'
import { scoreCase } from '../lib/study'
import { base, EducationalNote, IconBox, PageHeading, Pill, References, TimeLabel } from '../components/ui'
import type { SaveProgress } from './Library'

export function SimulatorList({ evaluation }: { evaluation: boolean }) {
  return <>
    <PageHeading icon={evaluation ? ClipboardCheck : FlaskConical} title={evaluation ? 'Evaluaciones' : 'Simulador clínico'} description={evaluation ? 'Resuelve preguntas por tema sin consultar estudios durante el intento.' : 'Practica la toma de decisiones con escenarios ficticios de dificultad progresiva.'}>
      <a className="button secondary" href={evaluation ? '#/simulador' : '#/evaluacion'}>{evaluation ? <FlaskConical size={17} /> : <ClipboardCheck size={17} />} {evaluation ? 'Ver simulaciones' : 'Modo evaluación'}</a>
    </PageHeading>
    <EducationalNote />
    <div className="content-grid">{cases.map(item => <a className="surface resource-card" href={'#/' + (evaluation ? 'evaluacion' : 'simulador') + '/' + item.id} key={item.id}>
      <div className="resource-top"><IconBox icon={evaluation ? ClipboardCheck : Stethoscope} accent={item.accent} /><Pill accent={item.accent}>{item.difficulty}</Pill></div>
      <h2>{item.title}</h2><p>{item.questions.length} decisiones · {evaluation ? 'Evaluación por tema' : 'Caso ficticio'}</p>
      <div className="resource-footer"><TimeLabel minutes={item.minutes} /><span className="text-link">{evaluation ? 'Iniciar evaluación' : 'Iniciar caso'} <ArrowRight size={16} /></span></div>
    </a>)}</div>
  </>
}

export function Simulator({ item, save, evaluation }: { item: ClinicalCase; save: SaveProgress; evaluation: boolean }) {
  const [answers, setAnswers] = useState<number[]>([])
  const [selected, setSelected] = useState<number>()
  const [studies, setStudies] = useState<string[]>([])
  const [done, setDone] = useState(false)
  const [pending, setPending] = useState(false)
  const [oral, setOral] = useState(false)
  const [oralText, setOralText] = useState('')
  const submitting = useRef(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const route = evaluation ? '/evaluacion' : '/simulador'
  const question = item.questions[answers.length]
  const availableStudies = item.studies.filter(study => (study.availableAfter ?? 0) <= answers.length)
  const result = done ? scoreCase(item, answers) : null

  function reset() {
    setAnswers([])
    setSelected(undefined)
    setStudies([])
    setDone(false)
    setOral(false)
    setOralText('')
    window.scrollTo(0, 0)
  }

  async function advance() {
    if (selected === undefined || submitting.current) return
    const next = [...answers, selected]
    if (next.length < item.questions.length) {
      setAnswers(next)
      setSelected(undefined)
      requestAnimationFrame(() => heading.current?.focus())
      return
    }
    submitting.current = true
    setPending(true)
    const attempt = {
      ...scoreCase(item, next), answers: next, id: crypto.randomUUID(),
      caseId: item.id, mode: evaluation ? 'evaluacion' as const : 'simulacion' as const,
      completedAt: new Date().toISOString(),
    }
    if (await save(data => ({ ...data, attempts: [...data.attempts, attempt] }))) {
      setAnswers(next)
      setSelected(undefined)
      setDone(true)
      requestAnimationFrame(() => heading.current?.focus())
    }
    setPending(false)
    submitting.current = false
  }

  return <div className="reading-area">
    <a className="back-link" href={'#' + route}><ArrowLeft size={16} /> {evaluation ? 'Volver a evaluaciones' : 'Volver al simulador'}</a>
    <PageHeading icon={evaluation ? ClipboardCheck : FlaskConical} title={item.title} description={evaluation ? 'Evaluación · Caso ficticio' : 'Escenario de práctica · Caso ficticio'} />
    <div className="detail-meta"><Pill accent={item.accent}>{item.difficulty}</Pill><TimeLabel minutes={item.minutes} /></div>
    <EducationalNote />
    {!done && <>
      <section className="surface lesson-detail"><h2>Presentación clínica</h2><p>{item.presentation}</p></section>
      {!evaluation && availableStudies.length > 0 && <section className="surface studies">
        <h2><Microscope size={20} /> Estudios disponibles</h2>
        <div className="study-actions">{availableStudies.map(study => <button key={study.title} className="button secondary" aria-pressed={studies.includes(study.title)} onClick={() => setStudies(current => current.includes(study.title) ? current.filter(title => title !== study.title) : [...current, study.title])}>{study.title}</button>)}</div>
        {availableStudies.filter(study => studies.includes(study.title)).map(study => <div className="finding" key={study.title}><h3>{study.title}</h3><p>{study.finding}</p>
          {study.image && <figure><img src={base + 'images/angio-simulada.png'} alt="Reconstrucción didáctica en dos paneles. La columna de contraste es continua en el panel izquierdo y presenta una interrupción focal a la altura de la rodilla en el derecho." /><figcaption>Esquema original de angio-TAC simulada. Sin imágenes de pacientes.</figcaption></figure>}
        </div>)}
      </section>}
      {question && <form className="surface question" onSubmit={event => { event.preventDefault(); void advance() }}>
        <div className="question-count"><span>Pregunta {answers.length + 1} de {item.questions.length}</span><progress aria-label="Progreso del caso" value={answers.length} max={item.questions.length} /></div>
        <h2 ref={heading} tabIndex={-1} id="case-question">{question.prompt}</h2>
        <div className="answers" role="radiogroup" aria-labelledby="case-question">
          {question.options.map((option, index) => <label className="answer" key={option}><input type="radio" name="answer" value={index} checked={selected === index} onChange={() => setSelected(index)} disabled={pending} /><span>{option}</span></label>)}
        </div>
        <button className="button primary" type="submit" disabled={selected === undefined || pending}>{pending ? 'Guardando…' : answers.length + 1 === item.questions.length ? 'Ver resolución' : 'Siguiente pregunta'} <ArrowRight size={17} /></button>
      </form>}
    </>}
    {result && <>
      <section className="surface lesson-detail resolution"><Pill>Intento guardado</Pill><h2 ref={heading} tabIndex={-1}>Resultado · {result.score}/{item.questions.length}</h2><h3>Diagnóstico</h3><p>{item.diagnosis}</p><h3>Discusión clínica</h3><p>{item.discussion}</p>
        <h3>Retroalimentación</h3>{item.questions.map((question, index) => {
          const correct = question.correct === answers[index]
          const Status = correct ? CheckCircle2 : XCircle
          return <div className="feedback" key={question.prompt}><Status size={19} className={correct ? 'success' : 'error-icon'} /><div><strong>{question.prompt}</strong><p>Tu respuesta: {question.options[answers[index]]}</p>{!correct && <p>Respuesta esperada: {question.options[question.correct]}</p>}<p>{question.explanation}</p></div></div>
        })}
      </section>
      <section className="surface lesson-detail"><h2>Pregunta de examen oral</h2><p>{item.oral}</p><label className="form-field oral-answer">Tu respuesta de práctica<textarea value={oralText} onChange={event => setOralText(event.target.value)} placeholder="Redacta tu respuesta sin datos de pacientes." maxLength={1600} rows={4} /></label>
        <button type="button" className="button secondary" aria-expanded={oral} disabled={!oral && !oralText.trim()} onClick={() => setOral(!oral)}>{oral ? 'Ocultar guía' : 'Comparar con la guía'}</button>
        {oral && <p className="finding">{item.oralGuide}</p>}
      </section>
      <References ids={item.references} />
      <div className="detail-actions"><button className="button primary" onClick={reset}><RotateCcw size={17} /> Repetir intento</button><a className="button secondary" href={'#/biblioteca/' + item.lesson}>Repasar tema <ArrowRight size={17} /></a><a className="button secondary" href="#/progreso">Ver historial</a></div>
    </>}
  </div>
}
