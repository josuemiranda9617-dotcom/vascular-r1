import { ArrowUpRight, BookOpen, Check, Clock3, Crosshair, HeartPulse, ScanLine, Scissors, ShieldAlert } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Accent, Category } from '../content/lessons'
import { references } from '../content/references'
import type { ReferenceId } from '../content/references'

export const base = import.meta.env.BASE_URL

export const categoryIcons: Record<Category, LucideIcon> = {
  'Emergencias': HeartPulse,
  'Ciencias básicas': BookOpen,
  'Técnicas quirúrgicas': Scissors,
  'Imágenes': ScanLine,
}

export function IconBox({ icon: Icon, accent = 'teal' }: { icon: LucideIcon; accent?: Accent }) {
  return <span className={'icon-box ' + accent}><Icon size={19} aria-hidden="true" /></span>
}

export function Pill({ children, accent = 'teal' }: { children: ReactNode; accent?: Accent }) {
  return <span className={'pill ' + accent}>{children}</span>
}

export function PageHeading({ icon, title, description, children }: { icon: LucideIcon; title: string; description: string; children?: ReactNode }) {
  return <div className="page-heading">
    <div><IconBox icon={icon} /><h1>{title}</h1><p>{description}</p></div>
    {children}
  </div>
}

export function References({ ids }: { ids: ReferenceId[] }) {
  return <section className="surface references">
    <h2><BookOpen size={20} /> Bibliografía</h2>
    {ids.map(id => {
      const item = references[id]
      return <a key={id} href={item.url} target="_blank" rel="noreferrer">
        <span><strong>{item.title}</strong><small>{item.byline}{'id' in item && ' · ' + item.id}</small></span>
        <ArrowUpRight size={17} aria-label="Abrir en otra pestaña" />
      </a>
    })}
    <p>Los enlaces externos requieren conexión a internet.</p>
  </section>
}

export function EducationalNote({ surgical = false }: { surgical?: boolean }) {
  return <aside className="education-note"><ShieldAlert size={19} /><p>
    {surgical
      ? 'Material educativo pendiente de revisión local. La práctica quirúrgica requiere entrenamiento supervisado y aplicación del protocolo institucional.'
      : 'Material educativo pendiente de revisión local. Para la atención clínica, consulta el protocolo institucional y al equipo supervisor.'}
  </p></aside>
}

export function TimeLabel({ minutes }: { minutes: number }) {
  return <span className="meta"><Clock3 size={14} /> {minutes} min</span>
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return <div className="surface empty"><IconBox icon={Crosshair} /><h2>{title}</h2><p>{description}</p></div>
}

export function DonePill() {
  return <Pill><Check size={13} /> Completado</Pill>
}
