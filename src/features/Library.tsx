import { useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Bookmark, Check, FlaskConical, Scissors, Search, Zap } from 'lucide-react'
import { cases } from '../content/cases'
import { categories, lessons } from '../content/lessons'
import type { Lesson } from '../content/lessons'
import type { Progress } from '../lib/model'
import { toggleId } from '../lib/model'
import { normalize } from '../lib/study'
import { base, categoryIcons, DonePill, EducationalNote, EmptyState, IconBox, PageHeading, Pill, References, TimeLabel } from '../components/ui'

export type SaveProgress = (change: (data: Progress) => Progress) => Promise<boolean>

export function Library({ data, preparation = false }: { data: Progress; preparation?: boolean }) {
  const [filter, setFilter] = useState('Todos')
  const [query, setQuery] = useState('')
  const visible = lessons.filter(lesson => {
    const categoryMatches = preparation
      ? lesson.category === 'Técnicas quirúrgicas'
      : filter === 'Todos' || filter === lesson.category || filter === 'Guardados' && data.saved.includes(lesson.id)
    return categoryMatches && normalize(lesson.title + ' ' + lesson.summary).includes(normalize(query))
  })

  return <>
    <PageHeading icon={preparation ? Scissors : BookOpen} title={preparation ? 'Preparación quirúrgica' : 'Biblioteca vascular'} description={preparation ? 'Revisa la anatomía aplicada y prepara la discusión con tu supervisor.' : 'Estudia los fundamentos de cirugía vascular a tu ritmo.'}>
      {preparation ? <a href="#/biblioteca" className="button secondary"><ArrowLeft size={17} /> Biblioteca</a> : <a href="#/biblioteca/preparacion" className="button secondary"><Scissors size={17} /> Preparación quirúrgica</a>}
    </PageHeading>
    {preparation && <EducationalNote surgical />}
    <div className="filter-bar">
      {!preparation && <div className="filters" aria-label="Filtrar por categoría">
        {['Todos', ...categories, 'Guardados'].map(item => <button key={item} className="filter" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
      </div>}
      <label className="search-field compact"><Search size={17} /><input aria-label="Buscar en biblioteca" placeholder="Buscar un tema…" value={query} onChange={event => setQuery(event.target.value)} /></label>
    </div>
    {visible.length === 0 ? <EmptyState title="Sin temas en este filtro" description="Prueba otra categoría o cambia el término de búsqueda." /> :
      <div className="content-grid">{visible.map(lesson => <a className="surface resource-card" href={'#/biblioteca/' + lesson.id} key={lesson.id}>
        <div className="resource-top"><IconBox icon={categoryIcons[lesson.category]} accent={lesson.accent} />{data.completed.includes(lesson.id) ? <DonePill /> : <Pill accent={lesson.accent}>{lesson.category}</Pill>}</div>
        <h2>{lesson.title}</h2><p>{lesson.summary}</p>
        <div className="resource-footer"><TimeLabel minutes={lesson.minutes} /> <span className="text-link">Abrir tema <ArrowRight size={16} /></span></div>
      </a>)}</div>}
  </>
}

export function LessonDetail({ lesson, data, save }: { lesson: Lesson; data: Progress; save: SaveProgress }) {
  const [busy, setBusy] = useState(false)
  const done = data.completed.includes(lesson.id)
  const saved = data.saved.includes(lesson.id)
  const clinicalCase = cases.find(item => item.lesson === lesson.id)
  const surgical = lesson.category === 'Técnicas quirúrgicas'
  async function toggle(key: 'saved' | 'completed') {
    setBusy(true)
    await save(current => ({ ...current, [key]: toggleId(current[key], lesson.id) }))
    setBusy(false)
  }
  return <div className="reading-area">
    <a href="#/biblioteca" className="back-link"><ArrowLeft size={16} /> Volver a biblioteca</a>
    <PageHeading icon={categoryIcons[lesson.category]} title={lesson.title} description={lesson.summary}>
      <button className="button secondary" disabled={busy} onClick={() => void toggle('saved')} aria-pressed={saved}><Bookmark size={18} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Guardado' : 'Guardar tema'}</button>
    </PageHeading>
    <div className="detail-meta"><Pill accent={lesson.accent}>{lesson.category}</Pill><TimeLabel minutes={lesson.minutes} />{done && <DonePill />}</div>
    <EducationalNote surgical={surgical} />
    <article className="surface lesson-detail">
      {lesson.sections.map((section, index) => <section key={section.title}>
        <h2>{section.title}</h2><p>{section.text}</p>
        {lesson.id === 'anatomia-arterial' && index === 0 && <figure><img src={base + 'images/arterias-pierna.png'} alt="Mapa del trayecto arterial desde la femoral común. La femoral profunda se bifurca en el muslo. La femoral continúa como poplítea tras el hiato del aductor y se divide en tibial anterior y tronco tibioperoneo." /><figcaption>Esquema original del eje arterial. Trayecto simplificado, sin escala.</figcaption></figure>}
      </section>)}
    </article>
    <References ids={lesson.references} />
    <div className="detail-actions">
      <button className="button primary" disabled={busy} onClick={() => void toggle('completed')}><Check size={18} /> {done ? 'Marcar como pendiente' : 'Marcar como estudiado'}</button>
      {clinicalCase && <a className="button secondary" href={'#/simulador/' + clinicalCase.id}><FlaskConical size={18} /> Practicar caso</a>}
    </div>
  </div>
}

export function Guard() {
  return <>
    <PageHeading icon={Zap} title="Consulta de guardia" description="Repasa hallazgos de alarma y abre los temas prioritarios de supervivencia R1." />
    <EducationalNote />
    <div className="content-grid guard-grid">{lessons.filter(item => item.guard).map(lesson => <article className="surface resource-card" key={lesson.id}>
      <IconBox icon={categoryIcons[lesson.category]} accent={lesson.accent} /><h2>{lesson.title}</h2>
      <ul>{lesson.guard?.map(point => <li key={point}>{point}</li>)}</ul>
      <a className="text-link" href={'#/biblioteca/' + lesson.id}>Abrir tema <ArrowRight size={16} /></a>
    </article>)}</div>
  </>
}
