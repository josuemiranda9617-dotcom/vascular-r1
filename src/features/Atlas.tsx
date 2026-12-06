import { useState } from 'react'
import { Map } from 'lucide-react'
import { atlas } from '../content/atlas'
import { EducationalNote, PageHeading, References } from '../components/ui'

export function Atlas() {
  const [region, setRegion] = useState(0)
  const [active, setActive] = useState(0)
  const plate = atlas[region]
  const item = plate.structures[active]
  return <div className="reading-area">
    <PageHeading icon={Map} title="Atlas vascular" description="Explora trayectos, variantes y relaciones quirúrgicas." />
    <EducationalNote />
    <section className="surface lesson-detail">
      <label className="form-field">Región anatómica
        <select value={region} onChange={event => { setRegion(Number(event.target.value)); setActive(0) }}>
          {atlas.map((entry, index) => <option value={index} key={entry.title}>{entry.title}</option>)}
        </select>
      </label>
      <div className="atlas-layout">
        <figure>
          <svg className="atlas-plate" viewBox="70 0 290 350" aria-hidden="true">
            {plate.structures.map((entry, index) => <path key={entry.name} d={entry.path} stroke={entry.color}
              strokeWidth={active === index ? 10 : 6} strokeLinecap="round" strokeLinejoin="round"
              opacity={active === index ? 1 : .58} fill={region === 4 && entry.path.endsWith('Z') ? entry.color + '40' : 'none'}
              onClick={() => setActive(index)} />)}
          </svg>
          <figcaption>{plate.view}. Ilustración original de VASCULAR R1, sin escala.</figcaption>
        </figure>
        <div className="atlas-labels">
          <div className="filters" aria-label="Estructuras anatómicas">
            {plate.structures.map((entry, index) => <button type="button" key={entry.name} className="filter" aria-pressed={active === index} onClick={() => setActive(index)}>{entry.name}</button>)}
          </div>
          <div className="finding" aria-live="polite"><h2>{item.name}</h2><p lang="en">{item.english}</p><p>{item.note}</p></div>
        </div>
      </div>
    </section>
    <p>Última revisión editorial: 6 de diciembre de 2026.</p>
    <References ids={['pathways', 'anatomy', 'compartment']} />
  </div>
}
